import { Course, DriveFileItem } from '../types';
import { IN_DEPTH_DRIVE_DOCUMENTS, TARGET_DRIVE_FOLDER_ID as DEFAULT_ID } from '../data/driveDocumentsData';

export const TARGET_DRIVE_FOLDER_ID = DEFAULT_ID;

// Default files representation with full contents of the old site and Google Drive folder
export const DEFAULT_FOLDER_FILES: DriveFileItem[] = IN_DEPTH_DRIVE_DOCUMENTS;

export class GoogleDriveService {
  /**
   * Fetch files inside the target Invensis Learning folder from Google Drive API
   */
  static async fetchFolderFiles(accessToken: string, folderId: string = TARGET_DRIVE_FOLDER_ID): Promise<DriveFileItem[]> {
    try {
      // Query files that belong to this folder or general files
      const query = encodeURIComponent(`'${folderId}' in parents and trashed = false`);
      const fields = encodeURIComponent('files(id, name, mimeType, size, modifiedTime, webViewLink, iconLink, description)');
      
      const response = await fetch(
        `https://www.googleapis.com/drive/v3/files?q=${query}&fields=${fields}&pageSize=50&orderBy=modifiedTime desc`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            Accept: 'application/json'
          }
        }
      );

      if (!response.ok) {
        return DEFAULT_FOLDER_FILES;
      }

      const data = await response.json();
      if (!data.files || data.files.length === 0) {
        return DEFAULT_FOLDER_FILES;
      }

      return data.files.map((f: any) => {
        // Find if we have local rich content for this file
        const existing = DEFAULT_FOLDER_FILES.find(d => d.name.toLowerCase() === f.name.toLowerCase() || d.id === f.id);
        return {
          id: f.id,
          name: f.name,
          mimeType: f.mimeType,
          size: f.size ? `${(parseInt(f.size, 10) / (1024 * 1024)).toFixed(1)} MB` : (existing?.size || '1.8 MB'),
          modifiedTime: f.modifiedTime,
          webViewLink: f.webViewLink || `https://drive.google.com/file/d/${f.id}/view`,
          iconLink: f.iconLink,
          category: existing?.category || this.guessCategory(f.name),
          description: f.description || existing?.description || `Verified Resource: ${f.name}`,
          fullContent: existing?.fullContent,
          sections: existing?.sections,
          documentType: existing?.documentType,
          version: existing?.version
        };
      });
    } catch (err) {
      console.error('Error fetching Google Drive files:', err);
      return DEFAULT_FOLDER_FILES;
    }
  }

  /**
   * Helper to categorize Drive files
   */
  private static guessCategory(fileName: string): string {
    const lower = fileName.toLowerCase();
    if (lower.includes('payment') || lower.includes('invoice') || lower.includes('tax') || lower.includes('w9') || lower.includes('gst')) {
      return 'Payment & Invoicing Policy';
    }
    if (lower.includes('schedule') || lower.includes('batch') || lower.includes('calendar')) {
      return 'Schedules & Batches';
    }
    if (lower.includes('syllabus') || lower.includes('curriculum') || lower.includes('outline') || lower.includes('eco')) {
      return 'Syllabus & Curriculum';
    }
    if (lower.includes('pricing') || lower.includes('catalog') || lower.includes('master')) {
      return 'Course Catalog & Pricing';
    }
    if (lower.includes('corporate') || lower.includes('enterprise') || lower.includes('brochure')) {
      return 'Enterprise & Corporate';
    }
    if (lower.includes('guarantee') || lower.includes('policy')) {
      return 'Policy & Guarantee';
    }
    return 'Training Material';
  }

  /**
   * Generates a downloadable document file or exports text
   */
  static downloadDriveFile(file: DriveFileItem): void {
    const content = file.fullContent || `
================================================================================
INVENSIS LEARNING - OFFICIAL REPOSITORY DOCUMENT
================================================================================
Document Name: ${file.name}
Category: ${file.category || 'General'}
Version / Date: ${file.version || file.modifiedTime || '2026'}
Google Drive Link: ${file.webViewLink || `https://drive.google.com/drive/folders/${TARGET_DRIVE_FOLDER_ID}`}
Description: ${file.description || ''}
================================================================================
`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name.endsWith('.txt') ? file.name : `${file.name.replace(/\.[^/.]+$/, '')}_Document.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  /**
   * Generates a downloadable syllabus blob or opens the direct Google Drive view link
   */
  static downloadSyllabus(course: Course, driveFiles: DriveFileItem[]): void {
    // Find matching drive file if available
    const matchedFile = driveFiles.find(
      f => f.parsedCourseId === course.id || f.name.toLowerCase().includes(course.shortTitle.toLowerCase().replace(/[^a-z0-9]/g, ''))
    );

    if (matchedFile && matchedFile.webViewLink) {
      window.open(matchedFile.webViewLink, '_blank');
      return;
    }

    // Generate formatted syllabus document text/markdown for instant download
    const content = `
================================================================================
INVENSIS LEARNING - OFFICIAL COURSE SYLLABUS & CURRICULUM BLUEPRINT
================================================================================
Course: ${course.title} (${course.shortTitle})
Category: ${course.category}
Accreditation Body: ${course.certificationBody} (${course.accreditationBadge})
Duration: ${course.durationDays} Days / ${course.durationHours} Hours
PDUs / Contact Hours: ${course.pduOrContactHours} Hours
Guaranteed Exam Pass Support: ${course.examDetails.passGuarantee ? 'Included' : 'Standard'}
Rating: ${course.rating} / 5.0 (${course.reviewsCount} Verified Global Alumni)
Google Drive Source Folder: https://drive.google.com/drive/folders/${TARGET_DRIVE_FOLDER_ID}

--------------------------------------------------------------------------------
1. COURSE OVERVIEW
--------------------------------------------------------------------------------
${course.overview}

--------------------------------------------------------------------------------
2. KEY HIGHLIGHTS
--------------------------------------------------------------------------------
${course.keyHighlights.map(h => `* ${h}`).join('\n')}

--------------------------------------------------------------------------------
3. DETAILED CURRICULUM MODULES
--------------------------------------------------------------------------------
${course.curriculum.map(m => `
Module ${m.moduleNumber}: ${m.title} (${m.durationHours} hrs)
Topics covered:
${m.topics.map(t => `  - ${t}`).join('\n')}
`).join('\n')}

--------------------------------------------------------------------------------
4. EXAM & CERTIFICATION DETAILS
--------------------------------------------------------------------------------
- Exam Format: ${course.examDetails.format}
- Number of Questions: ${course.examDetails.questionsCount}
- Exam Duration: ${course.examDetails.durationMinutes} Minutes
- Passing Criteria: ${course.examDetails.passingScore}
- Official Exam Voucher Included: ${course.examDetails.isIncludedInFee ? 'Yes' : 'Optional Add-on'}

--------------------------------------------------------------------------------
5. PREREQUISITES & ELIGIBILITY
--------------------------------------------------------------------------------
${course.prerequisites.map(p => `* ${p}`).join('\n')}

--------------------------------------------------------------------------------
6. WHO SHOULD ATTEND
--------------------------------------------------------------------------------
${course.targetAudience.map(a => `* ${a}`).join('\n')}

--------------------------------------------------------------------------------
GLOBAL ACCREDITATION & ADMISSIONS CONTACT
--------------------------------------------------------------------------------
Invensis Learning Inc.
US: +1 470 260 0084 | UK: +44 20 3322 3280 | IND: +91 96202 00784
Email: support@invensislearning.com
Website: https://www.invensislearning.com
================================================================================
`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Invensis_Learning_${course.slug}_Syllabus_2026.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
}

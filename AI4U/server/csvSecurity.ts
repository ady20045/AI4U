import Papa from "papaparse";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const MAX_ROWS = 100000;

interface ValidationResult {
  isValid: boolean;
  error?: string;
  data?: any[];
  headers?: string[];
}

export function validateCSVFile(file: Express.Multer.File): ValidationResult {
  // Check file size
  if (file.size > MAX_FILE_SIZE) {
    return {
      isValid: false,
      error: `File size exceeds ${MAX_FILE_SIZE / 1024 / 1024}MB limit`,
    };
  }

  // Check MIME type
  if (file.mimetype !== 'text/csv' && !file.originalname.endsWith('.csv')) {
    return {
      isValid: false,
      error: "Only CSV files are allowed",
    };
  }

  return { isValid: true };
}

export function parseAndValidateCSV(fileContent: string): ValidationResult {
  let parsedData: any;
  
  try {
    parsedData = Papa.parse(fileContent, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: false, // Keep as strings for validation
    });
  } catch (error: any) {
    return {
      isValid: false,
      error: `CSV parsing error: ${error.message}`,
    };
  }

  if (parsedData.errors.length > 0) {
    return {
      isValid: false,
      error: `CSV parsing error: ${parsedData.errors[0].message}`,
    };
  }

  const headers = parsedData.meta.fields || [];
  const data = parsedData.data;

  // Check row count
  if (data.length > MAX_ROWS) {
    return {
      isValid: false,
      error: `File exceeds maximum row limit of ${MAX_ROWS.toLocaleString()} rows`,
    };
  }

  // Validate headers - alphanumeric, spaces, and underscores only
  const headerPattern = /^[a-zA-Z0-9_\s]+$/;
  for (const header of headers) {
    if (!headerPattern.test(header)) {
      return {
        isValid: false,
        error: `Invalid column header "${header}". Only letters, numbers, spaces, and underscores are allowed.`,
      };
    }
  }

  // SQL Injection patterns
  const sqlPatterns = [
    /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC|UNION|TRUNCATE|GRANT|REVOKE)\b)/gi,
    /(--|;|\/\*|\*\/|xp_|sp_)/gi,
    /('|"|`|\$|\\)/g,
  ];

  // XSS patterns
  const xssPatterns = [
    /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
    /javascript:/gi,
    /on\w+\s*=/gi,
    /<iframe/gi,
    /<object/gi,
    /<embed/gi,
  ];

  // Command injection patterns
  const commandPatterns = [
    /(\||&|;|\$\(|\`)/g,
  ];

  // Validate ALL rows for security
  for (let i = 0; i < data.length; i++) {
    const row = data[i];
    for (const key in row) {
      const value = String(row[key] || "");

      // Check SQL injection
      for (const pattern of sqlPatterns) {
        if (pattern.test(value)) {
          return {
            isValid: false,
            error: `Potential SQL injection detected in row ${i + 1}. Please review your data.`,
          };
        }
      }

      // Check XSS
      for (const pattern of xssPatterns) {
        if (pattern.test(value)) {
          return {
            isValid: false,
            error: `Potential script injection detected in row ${i + 1}. Please review your data.`,
          };
        }
      }

      // Check command injection
      for (const pattern of commandPatterns) {
        if (pattern.test(value)) {
          return {
            isValid: false,
            error: `Potential command injection detected in row ${i + 1}. Please review your data.`,
          };
        }
      }
    }
  }

  // Sanitize data
  const sanitizedData = data.map(row => {
    const sanitizedRow: any = {};
    for (const key in row) {
      sanitizedRow[key] = sanitizeCell(String(row[key] || ""));
    }
    return sanitizedRow;
  });

  return {
    isValid: true,
    data: sanitizedData,
    headers,
  };
}

function sanitizeCell(value: string): string {
  return value
    .replace(/[<>]/g, '') // Remove angle brackets
    .replace(/['"`;]/g, '') // Remove quotes and semicolons
    .trim();
}

export { MAX_FILE_SIZE, MAX_ROWS };

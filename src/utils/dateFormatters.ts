/**
 * Extract the year from a release date string
 * @param releaseDate - The release date string in format "DD/MM/YYYY" or other date formats
 * @returns The year as a string, or "N/A" if the date is invalid
 */
export const extractYearFromReleaseDate = (releaseDate: string | null | undefined): string => {
  if (!releaseDate) {
    return "N/A";
  }

  try {
    // Split by "/" and get the year (third element, index 2)
    const dateParts = releaseDate.split("/");
    const year = dateParts[2];

    return year || "N/A";
  } catch {
    return "N/A";
  }
};

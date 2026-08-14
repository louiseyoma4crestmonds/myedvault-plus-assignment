function MPagination(currentPage: number, lastPage: number, maxLength: number) {
  const res: Array<number | string> = [];

  if (lastPage <= maxLength) {
    // If the number of pages is less than or equal to maxLength, display all pages
    for (let i = 1; i <= lastPage; i += 1) {
      res.push(i);
    }
  } else {
    // Always show the current page
    res.push(currentPage);

    // Determine when to show ellipsis and last page
    if (currentPage < lastPage - 1) {
      res.push(NaN);
      res.push(lastPage);
    } else if (currentPage === lastPage - 1) {
      res.push(currentPage + 1);
    } else if (currentPage === lastPage) {
      res.unshift(lastPage - 1);
    }
  }

  return res;
}

export default MPagination;

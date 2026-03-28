function linearSearch(list, searchValue) {
  for(let i = 0; i < list.length; i++) {
    if(list[i] === searchValue) {
      return i;
    }
  }
  
  return -1;
}
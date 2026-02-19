const mainSection = document.getElementById('main-section');
const categoryDropdown = document.getElementById('category-dropdown');
const viewCategoryBtn= document.getElementById('view-category-button');
const addBookmarkBtn = document.getElementById('add-bookmark-button');
const formSection = document.getElementById('form-section');
const formName = document.getElementById('name');
const url = document.getElementById('url');
const closeFormBtn = document.getElementById('close-form-button');
const addBookmarkBtnForm = document.getElementById('add-bookmark-button-form');
const bookmarkListSection= document.getElementById('bookmark-list-section');
const categoryList = document.getElementById('category-list');
const closeListBtn = document.getElementById('close-list-button');
const deleteBookmarkBtn = document.getElementById('delete-bookmark-button');
const categoryName = document.querySelectorAll('.category-name')



function getBookmarks(){
  const bookmarks=localStorage.getItem("bookmarks");
  if(!bookmarks)return [];
  
  try{
    const parsedArr = JSON.parse(bookmarks)
      if(!Array.isArray(parsedArr) || parsedArr.length ===0){
        return []
      }
      const validObj = parsedArr.every(b => b && typeof b === "object" && "name" in b && "category" in b && "url" in b);
      return validObj ? parsedArr : []
  }
    catch(e){
      return []
    }
  
}


const addBookmarks=()=>{
  if(formName.value.trim() === '' || url.value === ''){
    alert('Please, provide valid name and URL.')
    return;
  }

  const bookmarksArr = getBookmarks();

const bookmarkObj = {
  name: formName.value,
  category: categoryDropdown.value,
  url: url.value
}
bookmarksArr.push(bookmarkObj)

localStorage.setItem("bookmarks", JSON.stringify(bookmarksArr))

formName.value = '';
url.value=''

formSection.classList.toggle('hidden');
mainSection.classList.toggle('hidden');
}


const updateCategoryName=()=>{
const selectedIndex = categoryDropdown.selectedIndex;
  const selectedText = categoryDropdown.options[selectedIndex].text;
  categoryName.forEach(elName=> {
elName.textContent = selectedText;
  })
 
}

const displayOrCloseForm=()=>{
  formSection.classList.toggle('hidden');
mainSection.classList.toggle('hidden');
 updateCategoryName();
}


const displayOrHideCategory=()=>{
  bookmarkListSection.classList.toggle('hidden');
mainSection.classList.toggle('hidden');
updateCategoryName()

}


const displayCategory=()=>{
  const bookmarks = getBookmarks();

    const filteredCategory = bookmarks.filter((item) => item.category === categoryDropdown.value);
    categoryList.innerHTML= ``;

    if(filteredCategory.length === 0){
      categoryList.innerHTML = `<p>No Bookmarks Found</p>`
    }
    else{
      filteredCategory.forEach((bookmark) => {
        
    categoryList.innerHTML+= `
    <input 
    type="radio" 
    id="${bookmark.name}" 
    name="${bookmark.category}" 
    value="${bookmark.name}">
    <label for="${bookmark.name}"><a href="${bookmark.url}">${bookmark.name}</a></label>
    `
    })
    }

}

const deleteBookmark=()=>{
    const bookmarks = getBookmarks();
    const selectedRadio = document.querySelector('input[type="radio"]:checked');

    if(!selectedRadio) return;
    const selectedName = selectedRadio.value;
    const selectedCategory = selectedRadio.name

    console.log(selectedName, selectedCategory)

    const updatedBookmark = bookmarks.filter(bookmark => !(bookmark.category === selectedCategory && bookmark.name === selectedName));
    localStorage.setItem('bookmarks', JSON.stringify(updatedBookmark))

    displayCategory()
}



addBookmarkBtnForm.addEventListener('click', addBookmarks)


addBookmarkBtn.addEventListener('click',displayOrCloseForm);


viewCategoryBtn.addEventListener('click',()=>{
  displayOrHideCategory();
  displayCategory();
})

closeListBtn.addEventListener('click', ()=>{
  bookmarkListSection.classList.toggle('hidden');
mainSection.classList.toggle('hidden');
})

closeFormBtn.addEventListener('click', ()=>{
formSection.classList.toggle('hidden');
mainSection.classList.toggle('hidden');
})

deleteBookmarkBtn.addEventListener('click', deleteBookmark)

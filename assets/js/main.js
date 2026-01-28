


// forms----------------------------->forms------------------------>
const forms1=document.querySelector("form");
forms1.addEventListener("submit",(e)=>{
    e.preventDefault();
    //cound var
    const cound=document.querySelector("#count");
    const author=document.querySelector("#author").value.trim();
    const  book1=document.querySelector("#book").value.trim();
    console.log(author);
    console.log(book1);
    // if(author&&book)
    const currentbook=new book(author,book1);
    console.log(currentbook)
    // console.log(library.getbooks())
    lib.addbook(currentbook)
    console.log(lib.getbooks().length)
    //displaying the count
    cound.textContent=`Added Books (${lib.getbooks().length})`
    renderlibrary()
   document.querySelector("#author").value="";
   book1=document.querySelector("#book").value=""
})
function markAsread(index){
lib.getbooks()[index].markasread()
renderlibrary()
}
const remove=(index)=>{
    lib.removeBook(index);
    renderlibrary();
}
function renderlibrary(){
    
    const renderlibel=document.querySelector('#renderedLibrary');
    renderlibel.innerHTML=""
    lib.getbooks().forEach((book,index)=>{
        renderlibel.innerHTML+=`<li class="p-3 bg-blue-200 rounded flex justify-between mt-1">
        <div class="text-sm ${book.isread()?'line-through':""}">${book.author} by ${book.title}</div>
        <div><button class="bg-green-400 p-1 rounded mr-1 text-sm" onclick="markAsread(${index})">Mark as read</button>
        <button class="bg-red-400 p-1 rounded mr-1 text-sm" onclick="remove(${index})">remove</button></div>
      </li>`
    })
    
}

const book1=new book("kathir","one life")
console.log(book1)
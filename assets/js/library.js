class library{
    constructor(){
        this.books=[];
    }
    addbook(book){
        console.log(`added book:`,book);
        this.books.push(book)
    }
    getbooks(){
        return this.books
    }
    removeBook(index){
        if(index>=0&&index<this.books.length){
            this.books.splice(index,1);
        }
    }
}
const lib=new library();

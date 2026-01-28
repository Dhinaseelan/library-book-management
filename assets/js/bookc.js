
class book{
    constructor(author,title){
        this.author=author;
        this.title=title;
        this.read=false;
    }
    markasread(){
        this.read=true;
    }
    isread(){
        return this.read;
    }
}

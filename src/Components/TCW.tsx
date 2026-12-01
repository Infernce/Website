import './TCW.css';
import {Book, BookPage} from "../Articles/ArticleSnippets";

export default function TCW(){
    return(
    <Book>
        <BookPage>
            <div className="titlePage">
                <p>test</p>
                <p>test</p>
                <p>test</p>
            </div>
        </BookPage>
        <BookPage>
            <div className="titlePage">
                <p>test</p>
                <p>test</p>
                <p>test</p>

            </div>
        </BookPage>
        <BookPage>
            2
        </BookPage>
        <BookPage>
            <button>
                3
            </button>
        </BookPage>
        <BookPage>
            4
        </BookPage>
    </Book>
    )
}
import './Home.css'
import TCW from '../Articles/TCW/TCW.mdx'

export default function Home() {
    return (
        <div className="home">
            <div className="homeHeader">
                <img src='Open_book_logo.svg'/>
                <p>LearnTech CpE</p>
            </div>
            <div className="homeBook">
                <TCW />
            </div>
        </div>
    );
}
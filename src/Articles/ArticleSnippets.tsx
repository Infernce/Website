import React, { useState } from "react"
import { type ArticleMeta } from "./ArticleModule"
import './ArticleSnippets.css'

export function ArticleHeader( {articleMeta}: {articleMeta: ArticleMeta}) {
    return (
       <div className="articleHeader">
            <div className="articleHeaderTitle">
                <h1>{articleMeta.title}</h1>
            </div>
            <div className="articleHeaderBottom">
                <p className="articleHeaderInfoText">Date Published: {articleMeta.date_published}</p>
            </div>
       </div>
    )
}

type BookProps = {
    children: React.ReactElement<typeof BookPage>[];
}

export function Book ({children}: BookProps) {
    const pages = React.Children.toArray(children);
    const [pageNum, setPageNum] = useState<number>(0);

    function NextPage () {
        if(Math.ceil((pages.length - 1)/2) > pageNum)
        {
            setPageNum(pageNum + 1);
        }
    }

    function PrevPage () {
        if(pageNum > 0) {
            setPageNum(pageNum - 1);
        }
    }

    const handleKeyDown = (e: any) => {
        if(e.key === "ArrowLeft") {
            PrevPage();
        }
        if(e.key === "ArrowRight") {
            NextPage();
        }
    }

    return (
        <div className="bookContainer" tabIndex={0} onKeyDown={handleKeyDown}>
            {(() => {
                if(pageNum == 0){
                    return(
                        <button className="frontBook" onClick={() => {NextPage()}}>
                            <div className="binder">

                            </div>
                            <div className="frontPage">
                                {pages[pageNum]}
                            </div>
                        </button>
                    )
                }

                else{
                    return(
                        <div className="book">
                            <button className="leftPage" onClick={() => {PrevPage()}}>
                                {(() =>{
                                    if(pages[pageNum * 2 - 1] != null){
                                        return(
                                            <div style={{width: "100%", height: "100%"}}>
                                                <div className="pageContent">
                                                    {pages[pageNum * 2 - 1]}
                                                </div>
                                                <div className="pageNumber">
                                                    <div className="pageNumberBar">

                                                    </div>
                                                    <p>{pageNum * 2 - 1}</p>
                                                </div>
                                            </div>
                                        )
                                    }
                        
                                    return(
                                        <div/>
                                    )
                                    
                                })()}
                            </button>
                            <button className="rightPage" onClick={() => {NextPage()}}>
                                {(() =>{
                                    if(pages[pageNum * 2] != null){
                                       return(
                                            <div style={{width: "100%", height: "100%"}}>
                                                <div className="pageContent">
                                                    {pages[pageNum * 2]}
                                                </div>
                                                <div className="pageNumber">
                                                    <div className="pageNumberBar">

                                                    </div>
                                                    <p>{pageNum * 2}</p>
                                                </div>
                                            </div>
                                        )
                                    }
                                    
                                    return(
                                        <div/>
                                    )
                                })()}
                            </button>
                        </div>
                    )
                }
            })()}
        </div>
        
    );
}

export function BookPage ({children}: {children: React.ReactNode})
{
    return (
            children
    )
}
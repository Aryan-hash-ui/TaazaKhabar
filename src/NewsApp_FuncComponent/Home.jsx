import React  from 'react'
import { useState,useEffect } from 'react';
import NewsItem from './NewsItem'
import InfiniteScroll from 'react-infinite-scroll-component';
export default function Home(props) {
  
let [articles,setArticles]=useState([])
let [totalResults,setTotalResults]=useState(0)
let [page,setPage]=useState(1)

   // ✅ Initial API call
  useEffect(() => {
    const getAPIdata = async () => {
      try {
        const query = props.search ? props.search : props.q;

        const res = await fetch(
          `https://newsapi.org/v2/everything?q=${query}&pageSize=12&page=1&language=${props.language}&apiKey=${process.env.REACT_APP_NEWS_API}`
        );

        const data = await res.json();

        if (data.status === "ok") {
          setArticles(data.articles || []);
          setTotalResults(data.totalResults || 0);
          setPage(1);
        } else {
          console.error(data.message);
        }

      } catch (err) {
        console.error(err);
      }
    };

    getAPIdata();
  }, [props.search, props.q, props.language]);

  // ✅ Infinite scroll function (THIS is fetchData)
  const fetchData = async () => {
    try {
      const nextPage = page + 1;
      const query = props.search ? props.search : props.q;

      const res = await fetch(
        `https://newsapi.org/v2/everything?q=${query}&pageSize=12&page=${nextPage}&language=${props.language}&apiKey=${process.env.REACT_APP_NEWS_API}`
      );

      const data = await res.json();

      if (data.status === "ok") {
        setArticles(prev => [...prev, ...(data.articles || [])]);
        setPage(nextPage);
      }

    } catch (err) {
      console.error(err);
    }
  };



  
    return (
      <>
        <h5 className='backcolor text-center bg-primary text-light p-1 my-1 text-capitalize'>{props.search? props.search:props.q} News Articles</h5>
        <div className='container-fluid'>
        <InfiniteScroll
  dataLength={articles.length} //This is important field to render the next data
  next={fetchData}
  hasMore={articles.length < totalResults}
  loader={<div className='w-100 text-center' style={{height:"100px"}}>
    <div class="spinner-border text-primary" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
  </div>}>
          <div className='row'>
            {

              articles.map((item, index) => {
                return <NewsItem
                  key={index}
                  pic={item.urlToImage}
                  title={item.title}
                  description={item.description}
                  date={item.publishedAt}
                  source={item.source}
                  url={item.url}
                />

              })

            }

          </div>
</InfiniteScroll>
        </div>



      </>
    )
  }


import React from 'react'

const Book = ({data}) => {
  return <div>
    {
        data.map((el)=>{
           return <li key={el.id}>{el.name}</li>     
        })
    }
    </div>
  
};

export default Book
import React from 'react'
import { Button, Card } from 'react-bootstrap';

const Intropage = () => {

    let title='day1-react intro'
    let name='Dinesh'
    let age=23;
    let colors=['red','orange','green','blue','pink']

    let movie={
        id:1,
        mname:'ttt',
        showtime:10.30,
        tktprice:250
    }
    let isShow=false

    const doctors = [
  {
    docName: "Dr. Arun Kumar",
    exp: 10, // years
    spl: "Cardiologist",
    hospital: "Apollo Hospital"
  },
  
  {
    docName: "Dr. Priya Sharma",
    exp: 7,
    spl: "Dermatologist",
    hospital: "Fortis Healthcare"
  },

  {
    docName: "Dr. Ramesh Iyer",
    exp: 15,
    spl: "Orthopedic Surgeon",
    hospital: "MIOT Hospital"
  }
];



  return (
    <div>
<h1 style={{color:isShow?'orangered':'blue'}}>We have seen {title}</h1>

<button className={isShow?'showme':'dontshowme'}>{title}</button>


<Button>call {name}</Button>
{
    age>20 ? <div>
        <p>major - {age}</p>
        <button>reach him</button>
        
        </div>
         :<p>minor - {age}</p>
}

{
    //conditional rendering
    isShow && <p>im showing</p>
}


<p>{colors}</p>


{
    colors.map((clr)=><button style={{backgroundColor:clr, color:'black'}}>{clr}</button>)
}


<select>
    <option>select </option>
    {
        [1,2,3,4,5,6,7,8,9,10].map((num)=><option>{num}</option>)
    }
</select>
<Card style={{width:'200px'}} className='m-4 p-2'>
    
<p>{movie.id}</p>
<p>{movie.mname}</p>
<p>{movie.tktprice}</p>
</Card>


<div>
    <Card>
{
    doctors.map((obj)=><Card style={{width:'200px'}} className='p-3'>
        <p>{obj.docName}</p>
        <p>{obj.spl}</p>
        <p>{obj.hospital}</p>

        <Button variant='danger'>contact now</Button>
        
        </Card>)
}

    </Card>
</div>
    </div>
  )
}

export default Intropage
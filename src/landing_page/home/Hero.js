import React from 'react'
function Hero() {
    return ( 
        <div className='container'>
            <div className='row text-center'>
                <img src="media/images/homeHero.png" alt="Hero-Img" className='mb-5'/>
                <h1 className='mt-5'>
                    Invest in Everything
                </h1>
                <p>
                    Online platform to invest in stocks, derivatives , mutual funds and many more.
                </p>
                <button className='btn btn-primary' style={{width:"20%", margin:"0 auto"}}>Signup Now</button>

            </div>
            
        </div>
    );
}

export default Hero;
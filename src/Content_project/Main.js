import flipkart from './flipkart.png';
import amazon from './amazonlogo.png';
import nikeshoe from './nikeshoe.png';
import "./Main.css";



const Main = () => {
    return (
        // making the main part of the project
        <main className='box-main'>
            <div className='box-second'>
                <div>
                    <p className='content-main'>YOUR FEET DESERVE THE BEST</p>
                </div>
                <div>
                    <p className='content-main-small'>YOUR FEET DESERVE THE BEST AND WE'RE HERE TO HELP YOU WITH OUR SHOES. YOUR FEET DESERVE THE BEST AND WE'RE HERE TO HELP YOU WITH OUR SHOES.</p>
                </div>
                <div className='button-main'>
                    <button className='button-navigation'>Shop Now</button>
                    <button className='button-two'>Category</button>
                </div>
                <div>
                    <p className='last-paragraph'>Also Available On</p>
                    <span className='span-margin'>
                        <a href="#flipkart"><img src={flipkart} width={50} /></a>
                    </span>
                    <span>
                        <a href="#amazon"><img src={amazon} width={50} /></a>
                    </span>
                </div>
            </div>

            <div className='shoe-image'>
                <img src={nikeshoe} width={450} />
            </div>
        </main>
    );
}

export default Main;
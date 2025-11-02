import './Navigation.css';
import nikelogo from './nikelogo.jpg'
const Navigation = () => {
    // navigation part of the project
    return (
        <nav className="main-box">
            <div className='second-box'>
                <div><img src={nikelogo} alt="nikelogo" width={100}/></div>
            <div>
                <ul className='list-items'>
                    <li><a href="#menu">MENU</a></li>
                    <li><a href="#location">LOCATION</a></li>
                    <li><a href="#about">ABOUT</a></li>
                    <li><a href="#contact">CONTACT</a></li>
                </ul>
            </div>
            <div>
                <button className='button-navigation'>Login</button>
            </div>
            </div>
        </nav>
    );
}


export default Navigation;
import './App.css';
import Header from './components/Header';
import Nav from './components/Nav';
import Main from './components/Main';
import Footer from './components/Footer';
// import Factorial from './components/Factorial';
// import Fibonacci from './components/Fibonacci';
// import Power from './components/Power';

import data from './db.json';

function App()
{
    let menu =
    {
        "Главная"   :   "/index",
        "Магазин"   :   "/shop",
        "Новости"   :   "/news",
        "О компании":   "/about",
        "Контакты"  :   "/contacts",
    }
    let db = data.people;

    return (
        <div className="App">
            <Header />
            <Nav menu={menu} />
            <Main db={ db } />
            {/* <h1> Математический калькулятор:</h1>
            <Factorial />
            <Fibonacci />
            <Power /> */}
            
            <Footer />
        </div>
    );
}

export default App;

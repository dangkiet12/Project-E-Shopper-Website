import logo from './logo.svg';
import './App.css';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import { useLocation } from 'react-router-dom';
import MenuAcc from './components/layout/MenuAcc';
import MenuLeft from './components/layout/MenuLeft';

function App(props) {
  let params1 = useLocation()
  return (
    <div className="App">
     <Header />


     <section>
        <div className="container">
            <div className="row">
              {params1['pathname'].includes("account") ? <MenuAcc /> : <MenuLeft /> }
              
              {props.children}
            </div>
        </div>
     </section>


     <Footer />
    </div>
  );
}

export default App;

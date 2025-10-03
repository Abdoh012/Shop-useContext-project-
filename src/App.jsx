import Header from "./components/Header.jsx";
import Shop from "./components/Shop.jsx";
import { Context } from "./store/Shopping-cart-context.jsx";

function App() {
  return (
    <>
      <Context>
        <Header />
        <Shop />
      </Context>
    </>
  );
}

export default App;

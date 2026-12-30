import {Redirect,Route,NavLink} from "react-router-dom";
import ProductList from "./components/ProductList";
import Product from "./components/Product";
import { Switch } from "react-router-dom/cjs/react-router-dom.min";
import PageNotFound from "./components/commons/PageNotFound";

const App = () =>(
    <>
        <div className="flex space-x-2">
            
        </div>
        <Switch>
            <Route exact component={ProductList} path="/products"/>
            <Route exact component={Product} path="/product/:slug"/>
            <Redirect exact from="/" to="/products"/>
            <Route component={PageNotFound} path="*"/>
        </Switch>
    </> 
);

export default App;
import React, { Component, Fragment } from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom';
import { Provider } from 'react-redux';
import { Provider as AlertProvider } from 'react-alert';
import AlertTemplate from 'react-alert-template-basic';
import store from './store';

// styles
import './assets/css/bootstrap.min.css';
import './assets/scss/paper-kit.scss';
import './assets/scss/paper-kit-overrides.scss';

import './assets/scss/custom.scss';
import './assets/demo/demo.css';
import './assets/demo/react-demo.css';
import './assets/demo/react-demo.css';

import Dashboard from './components/leads/Dashboard';
import SkillTree from './views/examples/SkillTree';
import Alerts from './components/layout/Alerts';
import Login from './components/accounts/Login';
import Register from './components/accounts/Register';
import PrivateRoute from './components/common/PrivateRoute';

import { loadUser } from './actions/auth';
import Index from './views/Index';

//For Development
import NucleoIcons from './views/NucleoIcons';
import Sections from './views/Sections';
import Presentation from './views/Presentation';
import AboutUs from './views/examples/AboutUs';
import AddProduct from './views/examples/AddProduct';
import BlogPost from './views/examples/BlogPost';
import BlogPosts from './views/examples/BlogPosts';
import ContactUs from './views/examples/ContactUs';
import Discover from './views/examples/Discover';
import Ecommerce from './views/examples/Ecommerce';
import Error404 from './views/examples/Error404';
import Error422 from './views/examples/Error422';
import Error500 from './views/examples/Error500';
import LandingPage from './views/examples/LandingPage';
import LoginPage from './views/examples/LoginPage';
import ProductPage from './views/examples/ProductPage';
import ProfilePage from './views/examples/ProfilePage';
import RegisterPage from './views/examples/RegisterPage';
import SearchWithSidebar from './views/examples/SearchWithSidebar';
import Settings from './views/examples/Settings';
import TwitterRedesign from './views/examples/TwitterRedesign';

// Alert Options
const alertOptions = {
  timeout: 3000,
  position: 'top center',
};

class App extends Component {
  componentDidMount() {
    store.dispatch(loadUser());
  }

  render() {
    return (
      <Provider store={store}>
        <AlertProvider template={AlertTemplate} {...alertOptions}>
          <Router>
            <>
              <Alerts />
              <Switch>
                <PrivateRoute exact path="/" component={SkillTree} />
                <PrivateRoute exact path="/dashboard" component={Dashboard} />
                <Route exact path="/register" component={Register} />
                <Route exact path="/login" component={Login} />
                <Route path="/index" component={Index} />
                <Route path="/nucleo-icons" component={NucleoIcons} />
                <Route path="/sections" component={Sections} />
                <Route path="/presentation" component={Presentation} />
                <Route path="/about-us" component={AboutUs} />
                <Route path="/add-product" component={AddProduct} />
                <Route path="/blog-post" component={BlogPost} />
                <Route path="/blog-posts" component={BlogPosts} />
                <Route path="/contact-us" component={ContactUs} />
                <Route path="/discover" component={Discover} />
                <Route path="/e-commerce" component={Ecommerce} />
                <Route path="/error-404" component={Error404} />
                <Route path="/error-422" component={Error422} />
                <Route path="/error-500" component={Error500} />
                <Route path="/landing-page" component={LandingPage} />
                <Route path="/login-page" component={LoginPage} />
                <Route path="/product-page" component={ProductPage} />
                <Route path="/profile-page" component={ProfilePage} />
                <Route path="/register-page" component={RegisterPage} />
                <Route path="/search-with-sidebar" component={SearchWithSidebar} />
                <Route path="/settings" component={Settings} />
                <Route path="/twitter-redesign" component={TwitterRedesign} />
                <Redirect to="/" />
              </Switch>
            </>
          </Router>
        </AlertProvider>
      </Provider>
    );
  }
}

ReactDOM.render(<App />, document.getElementById('app'));

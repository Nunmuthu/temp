import logo from './logo.svg';
import './App.css';
import ItemCounter from './item-counter/item-counter';
import UsersTableAsync from './rest-api-calls/call-async-fetch';
import UsersTableAxios from './rest-api-calls/call-axios';
import UsersTableFetch from './rest-api-calls/call-fetch';
import UsersTableXML from './rest-api-calls/call-xml-http-req';

function App() {
  return (
    <div className="App">
      <ItemCounter />
      <UsersTableAsync />
      <UsersTableAxios />
      <UsersTableFetch />
      <UsersTableXML />
    </div>
  );
}

export default App;

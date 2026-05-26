import './App.css';

import FirstComponent from "./components/FirstComponent";
import AnotherComponent from "./components/anothercomponent";
import Images from "./components/imagens";
import Hooks from "./components/Hooks";
import List from './components/list';
import RenderCond from './components/RenderCond';
import Fragment from './components/fragment';
import Container from './components/Container';

function App() {
  return (
    <div className="firstcomponent">
   <h2>hello react</h2>
   <FirstComponent />
   <AnotherComponent />
   <Images/>
   <Hooks/>
   <List/>
   <RenderCond x={5} />
   <Fragment />
   <Container>
    <h1>laurao!</h1>
   </Container>
    </div>
  );
};

export default App;

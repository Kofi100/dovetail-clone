import './App.css';
import { FiArrowUpRight, FiSquare } from "react-icons/fi";
function App() {
  return (
    <div className="App bg-black text-white">
      <header className="hidden">
        image
        <section>
          Product || Resources || Enterprise || Customers || Pricing || Contact Sales
        </section>
        <section>
          Login || Try Dovetail free
        </section>
      </header>
      <main>
        <section id='hero'className='h-screen flex flex-col justify-evenly'>

          <section className='flex flex-col items-center gap-5'>
            <a href="" className='flex flex-row items-center justify-center gap-3 uppercase bg-gray-500/30 p-3 rounded'> <FiSquare/> Watch the fall launch 2025 keynote <FiArrowUpRight/> </a>
            <p className='text-8xl font-semibold'>Real-time customer intelligence</p>
            <p>
              Unify feedback across GTM,CX, and Product. Let AI surface the signals that matter.
              <br />
              Instantly create evidence-backed tickets,PRDs,prototypes,and more.
            </p>
            <div className='flex justify-center gap-5'>
              <a href="" className='px-5 py-2 bg-gray-300/30 rounded'>Try Dovetail free</a>
              <a href="" className='px-5 py-2 bg-gray-300/30 rounded'>Contact sales</a>
            </div>
          </section>
          <section className=''>
            <ul className='flex justify-evenly'>
              <li>aws</li>
              <li>Breville</li>
              <li>Atlassian</li>
              <li>Deloitte</li>
              <li>okta</li>
              <li>Canva</li>
              <li>shopify</li>
              <li>intel</li>
            </ul>
                 </section>
        </section>
      </main>
    </div>
  );
}

export default App;

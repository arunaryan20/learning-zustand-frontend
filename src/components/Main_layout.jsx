import { Outlet } from 'react-router-dom'
import Header from './Header';
import Footer from './Footer';

const Main_layout = () => {
  return (
    <>
        <Header />
        <main className='min-h-screen pt-20'>
            <Outlet />
        </main>
        <Footer />
    </>
  )
}

export default Main_layout
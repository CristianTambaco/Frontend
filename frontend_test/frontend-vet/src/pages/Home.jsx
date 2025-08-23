
import logoDogCatMain from '../assets/dogmain.png'

import { Link } from 'react-router'


export const Home = () => {
    return (
        <>
            <header className="container mx-auto h-40 text-center py-4 md:flex justify-between items-center px-4 md:h-20 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-b-xl">
                <h1 className='font-bold text-3xl my-2 text-white'>Front<span className='text-amber-300'>end</span></h1>
                
                <ul className='flex justify-center items-center gap-5 my-4'>
                    
                </ul>
            </header>

            <main className='text-center py-6 px-8 bg-gradient-to-r from-pink-100 to-orange-100 md:text-left md:flex justify-between items-center gap-10 md:py-6'>
                <div>
                    <h1 className='font-lato font-extrabold text-indigo-900 uppercase text-4xl my-4 md:text-5xl'>
                        Sistema de gestión
                    </h1>


                    <p className='text-lg my-6 font-sans text-gray-600'>
                        Clic para iniciar sesión
                    </p>

                    <Link 
                        to="/login" 
                        className='block bg-gradient-to-r from-amber-500 to-amber-800 w-40 py-2 mx-auto text-white rounded-full text-center sm:mx-0 hover:bg-amber-600 shadow-lg transition duration-300'>
                        Login
                    </Link>
                </div>
                <div className='hidden md:block'>
                    <img src={logoDogCatMain} alt="smart dog and cat illustration" className='rounded-lg shadow-xl' />
                </div>
            </main>

            <footer className='text-center bg-gradient-to-r from-indigo-200 to-pink-100 p-6 sm:px-20 sm:py-10 mt-20 rounded-tl-3xl rounded-tr-3xl space-y-8'>
                <div className='flex justify-between items-center'>
                    <div className='text-3xl font-extrabold text-indigo-900'>
                        Contactos
                    </div>
                </div>

                <div className='flex justify-between items-center'>
                    <div className='text-left'>
                        <p className='font-bold my-2 text-gray-700'>Correo: correo@gmail.com</p>
                        <p className='font-bold text-gray-700'>Teléfono: 055555555</p>
                    </div>
                    <div className='flex-1 sm:max-w-1/2'>
                        <form action="#" className='w-full p-4'>
                            
                        </form>
                    </div>
                </div>

                <hr className='border-1 border-amber-500' />

                <p className='font-semibold text-gray-600'>
                    copyright - © 
                </p>
            </footer>
        </>
    );
}

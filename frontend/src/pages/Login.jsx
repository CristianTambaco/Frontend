import { useState } from 'react';
import { Link } from 'react-router';

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="flex flex-col sm:flex-row h-screen bg-gradient-to-r from-indigo-200 to-purple-300">
            {/* Imagen de fondo */}
            <div className="w-full sm:w-1/2 h-1/3 sm:h-screen bg-[url('/public/images/doglogin.jpg')] 
                bg-no-repeat bg-cover bg-center sm:block hidden rounded-l-3xl shadow-lg">
            </div>

            {/* Contenedor de formulario */}
            <div className="w-full sm:w-1/2 h-screen bg-white flex justify-center items-center rounded-r-3xl">
                <div className="md:w-4/5 sm:w-full p-8 shadow-xl rounded-lg bg-white">
                    <h1 className="text-3xl font-semibold mb-2 text-center text-gray-700 uppercase">Bienvenido(a) de nuevo</h1>
                    <small className="text-gray-500 block my-4 text-sm">Por favor ingresa tus datos</small>

                    <form>
                        {/* Correo electrónico */}
                        <div className="mb-4">
                            <label className="mb-2 block text-sm font-semibold text-gray-600">Correo electrónico</label>
                            <input 
                                type="email" 
                                placeholder="Ingresa tu correo" 
                                className="block w-full rounded-md border border-gray-300 focus:border-purple-600 focus:outline-none focus:ring-1 focus:ring-purple-600 py-3 px-4 text-gray-700 shadow-md transition-all duration-300" 
                            />
                        </div>

                        {/* Contraseña */}
                        <div className="mb-4 relative">
                            <label className="mb-2 block text-sm font-semibold text-gray-600">Contraseña</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="********************"
                                    className="block w-full rounded-md border border-gray-300 focus:border-purple-600 focus:outline-none focus:ring-1 focus:ring-purple-600 py-3 px-4 text-gray-700 shadow-md pr-10 transition-all duration-300"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
                                >
                                    {showPassword ? (
                                        <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A9.956 9.956 0 0112 19c-4.418 0-8.165-2.928-9.53-7a10.005 10.005 0 0119.06 0 9.956 9.956 0 01-1.845 3.35M9.9 14.32a3 3 0 114.2-4.2m.5 3.5l3.8 3.8m-3.8-3.8L5.5 5.5" />
                                        </svg>
                                    ) : (
                                        <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0zm-9.95 0a9.96 9.96 0 0119.9 0m-19.9 0a9.96 9.96 0 0119.9 0M3 3l18 18" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Botón de iniciar sesión */}
                        <div className="my-4">
                            <Link 
                                to="/dashboard" 
                                className="py-3 w-full block text-center bg-purple-600 text-white border rounded-xl hover:bg-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                            >
                                Iniciar sesión
                            </Link>
                        </div>
                    </form>

                    {/* Enlaces para volver o registrarse */}
                    <div className="mt-3 text-sm flex justify-between items-center">
                        <Link to="/" className="underline text-sm text-gray-500 hover:text-gray-900">Regresar</Link>
                        <Link 
                            to="/register" 
                            className="py-2 px-5 bg-gray-600 text-white border rounded-xl hover:bg-gray-700 transition-all duration-300 transform hover:scale-105"
                        >
                            Registrarse
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;

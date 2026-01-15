import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';

const Header = () => {
    // const isAuthenticated = true;
    // const user = { fullName: "Júlio", role: "employer" };
    
    const {user, isAuthenticated} = useAuth();
    const navigate = useNavigate();

    return (
        <motion.header
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{  duration: 0.6}}
            className='fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100'
        >
            <div className='container mx-auto px-4'>
                <div className='flex items-center justify-between h-16'>
                    {/* Logo */}
                    <div className='flex items-center space-x-3'>
                        <div className='w-8 h-8 bg-linear-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center'>
                            <Briefcase className='w-5 h-5 text-white' />
                        </div>
                        <span className='text-xl font-bold text-gray-900'>FUABC</span>
                    </div>

                    {/* Navigations links - hidden on mobile */}
                    <nav className='hidden md:flex items-center space-x-8'>
                        <a onClick={() => navigate("/encontrar-vagas")}
                            className='text-gray-600 hover:text-gray-900 transition-colors font-medium cursor-pointer'>
                            Encontrar vagas
                        </a>
                        <a onClick={() => navigate(
                            isAuthenticated && user?.role === "employer"
                                ? "/dashboard"
                                : "/entrar"
                        )}
                            className='text-gray-600 hover:text-gray-900 transition-colors font-medium cursor-pointer'
                        >
                            Empresa
                        </a>
                    </nav>

                    {/* Auth buttons */}
                    <div className='flex items-center space-x-3'>
                        {
                            isAuthenticated ? (
                                <div className='flex items-center space-x-3'>
                                    <span className='text-gray-700'>Bem-vindo, {user?.fullName}</span>
                                    <a href={
                                        user?.role === "employer"
                                            ? "/dashboard"
                                            : "/encontrar-vagas"
                                    }
                                        className='bg-linear-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-sm hover:shadow-md'
                                    >
                                        Dashboard
                                    </a>
                                </div>
                            ) : (
                                <>
                                    <a
                                        href="/entrar"
                                        className='text-gray-600 hover:text-gray-900 transition-colors font-medium px-4 py-2 rounded-lg hover:bg-gray-500'>
                                        Entrar
                                    </a>
                                    <a
                                        href="/registrar"
                                        className='bg-linear-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-sm hover:shadow-md'>
                                        Registrar
                                    </a>
                                </>
                            )}
                    </div>
                </div>
            </div>
        </motion.header>
    )
}

export default Header
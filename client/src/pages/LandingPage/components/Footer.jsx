import { Briefcase } from 'lucide-react'

const Footer = () => {
    return (
        <footer className='relative bg-gray-50 text-gray-900 overflow-hidden'>
            <div className='relative z-10 px-6 py-16'>
                <div className='max-w-6xl mx-auto'>
                    {/* Main footer content */}
                    <div className='text-center space-y-8'>
                        {/* Logo */}
                        <div className='space-y-4'>
                            <div className='flex items-center justify-center space-x-2 mb-6'>
                                <div className='w-10 h-10 bg-linear-to-r from-blue-500 to-purple-500 rounded-lg flex items-center  justify-center'>
                                    <Briefcase className='w-6 h-6 text-white' />
                                </div>
                                <h3 className='text-2xl font-bold text-gray-800'>FUABC</h3>
                            </div>
                            <p className={`text-sm text-gray-600 max-w-md mx-auto`}>
                                Conectando profissionais talentosos a empresas inovadoras em todo o mundo. O sucesso da sua carreira é a nossa missão.
                            </p>
                        </div>
                        {/* Copyright */}
                        <div className='space-y-2'>
                            <p className={`text-sm text-gray-600`}>
                                @ {new Date().getFullYear()}
                            </p>
                            <p className=''>
                                Dev Júlio Valente
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
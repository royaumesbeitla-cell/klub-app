import { motion } from 'framer-motion';
import logo from '../assets/logo.png';

const SplashScreen = () => {
    return (
        <div className="flex-center" style={{
            height: '100vh',
            width: '100vw',
            background: 'var(--bg-deep)',
            position: 'fixed',
            top: 0,
            left: 0,
            zIndex: 9999
        }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="flex-center"
                style={{ flexDirection: 'column' }}
            >
                <motion.img
                    src={logo}
                    alt="KLUB Logo"
                    style={{ width: '120px', height: '120px', marginBottom: '24px' }}
                    animate={{
                        y: [0, -10, 0],
                        filter: ["drop-shadow(0 0 0px var(--color-primary))", "drop-shadow(0 0 20px var(--color-primary))", "drop-shadow(0 0 0px var(--color-primary))"]
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.h1
                    className="text-gradient"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    style={{ fontSize: '2rem', letterSpacing: '2px' }}
                >
                    KLUB
                </motion.h1>
            </motion.div>
        </div>
    );
};

export default SplashScreen;

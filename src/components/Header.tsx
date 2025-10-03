import { useState } from 'react';
import { useUser } from '../context/UserContext';
import BurgerMenu from './BurgerMenu';
import './Header.css';

interface HeaderProps {
    userName: string;
}

const Header = ({ userName }: HeaderProps) => {
    const { logout } = useUser();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className="header">
            <div className="header-content">
                <button 
                    className="burger-button"
                    onClick={toggleMenu}
                    aria-label="Menu"
                >
                    <span className="burger-line"></span>
                    <span className="burger-line"></span>
                    <span className="burger-line"></span>
                </button>
                
                <h1 className="app-name">LuminIA</h1>
                
                <div className="user-section">
                    <span className="user-name">{userName}</span>
                    <button 
                        className="logout-button"
                        onClick={logout}
                        title="Sair"
                    >
                        Sair
                    </button>
                </div>
            </div>
            
            <BurgerMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
        </header>
    );
};

export default Header;

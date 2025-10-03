import { useNavigate } from 'react-router-dom';
import './BurgerMenu.css';

interface BurgerMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

const BurgerMenu = ({ isOpen, onClose }: BurgerMenuProps) => {
    const navigate = useNavigate();

    const handleNavigation = (path: string) => {
        navigate(path);
        onClose();
    };

    return (
        <>
            {isOpen && <div className="menu-overlay" onClick={onClose} />}
            <nav className={`burger-menu ${isOpen ? 'open' : ''}`}>
                <ul className="menu-items">
                    <li>
                        <button 
                            className="menu-item"
                            onClick={() => handleNavigation('/')}
                        >
                            Meus Dispositivos
                        </button>
                    </li>
                    <li>
                        <button 
                            className="menu-item"
                            onClick={() => handleNavigation('/solucao')}
                        >
                            Gerar Solução
                        </button>
                    </li>
                </ul>
            </nav>
        </>
    );
};

export default BurgerMenu;

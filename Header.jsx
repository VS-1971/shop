
export function Header () {
    return (
        <nav>
            <div className='nav-wrapper'>
                <a
                    href='!#'
                    className='brand-logo #6a1b9a purple darken-3'
                >
                    Shop-Test
                </a>
                <ul
                    id='nav-mobile'
                    className='right hide-on-med-and-down'
                >
                    <li className='#6a1b9a purple darken-3'>
                        <a href='sass.html'>Sass</a>
                    </li>
                </ul>
            </div>
        </nav>
    );
}

export function Footer () {
    return (
        <footer className='page-footer #ab47bc purple lighten-1'>
            <div className='footer-copyright'>
                <div className='container #6a1b9a purple darken-3'>
                    © {new Date().getFullYear()} Copyright Text
                    <a
                        className='grey-text text-lighten-4 right'
                        href='#!'
                    >
                        Repad
                    </a>
                </div>
            </div>
        </footer>
    );

}
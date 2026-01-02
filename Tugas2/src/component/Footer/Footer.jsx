function Footer({ftr}) {
    return(
        <div align="center">
            <footer> 
                <p>&copy; 2026 Nama Perusahaan Anda. Hak Cipta Dilindungi.</p>
                <p>Informasi Kontak: <a href="">Belidermawan01@gmail.com</a> |  
                <a href="">0838-4025-4611</a></p><p>
                <a href="">Tentang Kami</a> | 
                <a href="i">Kebijakan Privasi</a>
                <span>Make with <b style={{ color: 'red' }}>&#10084;</b></span>
                </p>{ftr}
    
    </footer>
        </div>
    )
}

export default Footer;
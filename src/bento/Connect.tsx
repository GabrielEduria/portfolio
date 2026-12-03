
const Connect = () => {
    return (
        <div className="p-3">
          <h2 className="text-xl font-bold mb-3">Connect</h2>
            <div className="flex flex-col gap-2 text-sm">
              <a 
                href="https://www.linkedin.com/in/gabrieleduria/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 w-fit transition transform duration-200 hover:scale-105"
              >
                <img src="/svg/linkedin.png" alt="LinkedIn" className="w-[24px]" />
                <span>LinkedIn</span>
              </a>

              <a 
                href="https://github.com/gabrieleduria" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 w-fit transition transform duration-200 hover:scale-105"
              >
                <i className="fa-brands fa-github text-[25px] leading-none pl-[0.5]"></i>
                <span>GitHub</span>
              </a>

              <a 
                href="https://www.facebook.com/gbrl.zkl/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 w-fit transition transform duration-200 hover:scale-105"
              >
                <img src="/svg/facebook.png" alt="Facebook" className="w-[24px]" />
                <span>Facebook</span> 
              </a>

              <a 
                href="https://www.instagram.com/gbrl.zkl/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 w-fit transition transform duration-200 hover:scale-105"
              >
                <img src="/svg/instagram.png" alt="Instagram" className="w-[24px]" />
                <span>Instagram</span>
              </a>

              <a 
                href="https://open.spotify.com/playlist/126SjKGW3wClaHWE244IFZ" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 w-fit transition transform duration-200 hover:scale-105"
              >
                <img src="/svg/spotify.png" alt="Spotify" className="w-[24px]" />
                <span>Spotify</span>
              </a>
            </div>
        </div>

    )
}

export default Connect

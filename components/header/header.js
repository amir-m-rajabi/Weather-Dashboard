export function renderHeader(){
    return `

      <div class="container_header">
        <p class="logo">logo</p>
        <div class="serach_box">
          <button for="search_input" class="search_btn">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-search preview-icon"
              id="search_btn_icon"
            >
              <path d="m21 21-4.34-4.34" />
              <circle cx="11" cy="11" r="8" />
            </svg>
          </button>
          <input
            type="search"
            name=""
            id="search_input"
            placeholder="search city..."
          />

          <div class="search_results">
            
          </div>
        </div>
        <div class="theme_box">

            <button
                class="theme_toggle"
                type="button"
                aria-label="Switch to light theme"
                aria-pressed="true"
            >
        
                <span class="theme_toggle_icon theme_toggle_sun">
                    <!-- Sun SVG -->
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    >
                        <circle cx="12" cy="12" r="4"/>
                        <path d="M12 2v2"/>
                        <path d="M12 20v2"/>
                        <path d="m4.93 4.93 1.41 1.41"/>
                        <path d="m17.66 17.66 1.41 1.41"/>
                        <path d="M2 12h2"/>
                        <path d="M20 12h2"/>
                        <path d="m6.34 17.66-1.41 1.41"/>
                        <path d="m19.07 4.93-1.41 1.41"/>
                    </svg>
                </span>
        
                <span class="theme_toggle_icon theme_toggle_moon">
                    <!-- Moon SVG -->
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    >
                        <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>
                    </svg>
                </span>
        
                <span class="theme_toggle_thumb"></span>
        
            </button>
        
        </div>
      </div>


    `
}
import "@mui/material/styles";


declare module "@mui/material/styles" {

  interface Theme {

    custom: {

      common: {
        darkText: string;
      };

      weatherCard: {
        bg: string;       
        pillBg: string;   
        text: string;     
        subText: string;  
        shadow: string;   
      };

      chart: {
        bg: string;       
        title: string;    
        grid: string;     
        ticks: string;    
        line: string;     
        shadow: string;   
      };

      header: {
        bg: string;
        shadow: string;
        text: string;
        subText: string;

        selectBorder: string;
        selectHoverBorder: string;
        selectFocusBorder: string;
        selectLabel: string;
        selectBg: string;

        settingsIdle: { border: string; bg: string; icon: string };
        settingsOpen: { border: string; bg: string; icon: string };

        popover: { bg: string; border: string; shadow: string; title: string };

        pill: {
          idleBg: string;
          idleBorder: string;
          idleText: string;
          activeBg: string;
          activeBorder: string;
          activeText: string;
        };

        exitText: string;
        exitHoverBg: string;
      };

      forecastCard: {
        idleBg: string;
        activeBg: string;
        activeBorder: string;
        activeShadow: string;
        title: string;
        subText: string;
        separatorGradient: string;
        bg: string;
      };
    };
  }

  
  interface ThemeOptions {
    custom?: {

      common?: {
        darkText?: string;
      };

      weatherCard?: {
        bg?: string;
        pillBg?: string;
        text?: string;
        subText?: string;
        shadow?: string;
      };

      chart: {
        bg: string;
        title: string;
        grid: string;
        ticks: string;
        line: string;
        shadow: string;
      };

      header: {
        bg: string;
        shadow: string;
        text: string;
        subText: string;

        selectBorder: string;
        selectHoverBorder: string;
        selectFocusBorder: string;
        selectLabel: string;
        selectBg: string;

        settingsIdle: { border: string; bg: string; icon: string };
        settingsOpen: { border: string; bg: string; icon: string };

        popover: { bg: string; border: string; shadow: string; title: string };

        pill: {
          idleBg: string;
          idleBorder: string;
          idleText: string;
          activeBg: string;
          activeBorder: string;
          activeText: string;
        };

        exitText: string;
        exitHoverBg: string;
      };

      forecastCard: {
        idleBg: string;
        activeBg: string;
        activeBorder: string;
        activeShadow: string;
        title: string;
        subText: string;
        separatorGradient: string;
        bg: string;
      };
    };
  }
}




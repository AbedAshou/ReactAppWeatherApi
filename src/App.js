import "./App.css";

// MATERIAL UI COMPONENT
import Container from "@mui/material/Container";
import { createTheme, ThemeProvider, Typography } from "@mui/material";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";
// react
import { useEffect, useState } from "react";
//External libraries
import { useTranslation } from "react-i18next";
import axios from "axios";
import moment from "moment/moment";
import "moment/min/locales";
moment.locale("ar");

const theme = createTheme({
  typography: {
    fontFamily: ["IBM"],
  },
});
let cancelAxiose = null;
function App() {
  const { t, i18n } = useTranslation();
  const [locale , setlocal]= useState("ar")
  const [timeAndDate, setTimeAndDate] = useState("");
  const [temp, setTemp] = useState({
    number: null,
    description: "",
    min: null,
    max: null,
    icon: null,
  });

  //==== EVENT HANDLERS ==
  function handleLanguageClick(){
    if(locale == "en"){
      setlocal("ar")
       i18n.changeLanguage("ar");
       moment.locale("ar");
    }else{
      setlocal("en")
       i18n.changeLanguage("en");
       moment.locale("en");
    }
     setTimeAndDate(moment().format("MMMM Do YYYY, h:mm:ss a"));
  }
  useEffect(() => {
    i18n.changeLanguage("ar");
    setTimeAndDate(moment().format("MMMM Do YYYY, h:mm:ss a"));
    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=31.5000&lon=34.4667&appid=c331e4bfaefded08cde62c52ed59795e",
        {
          cancelToken: new axios.CancelToken((c) => {
            cancelAxiose = c;
          }),
        },
      )
      .then(function (response) {
        // handle success
        const responseTemp = Math.round(response.data.main.temp - 273.15);
        const min = Math.round(response.data.main.temp_min - 273.15);
        const max = Math.round(response.data.main.temp_max - 273.15);
        const description = response.data.weather[0].description;
        const icon = response.data.weather[0].icon;

        setTemp({
          number: responseTemp,
          max: max,
          min: min,
          description: description,
          icon: `https://openweathermap.org/img/wn/${icon}@2x.png`,
        });
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      });
    return () => {
      cancelAxiose();
    };
  }, []);

  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm">
          {/*CONTENT CONTAINER */}
          <div
            style={{
              height: "100vh",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column",
            }}
          >
            {/* CARD */}
            <div
              dir={locale == "ar" ? "rtl" : "ltr"}
              style={{
                background: "rgb(28 52 91 /36%",
                color: "white",
                padding: "10px",
                borderRadius: "15px",
                boxShadow: "0px 11px 1px rgba(0,0,0,0.05)",
                width: "100%",
              }}
            >
              {/* CONTENT */}
              <div>
                {/* CITY & TIME */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "end",
                    justifyContent: "start",
                  }}
                  dir={locale == "ar" ? "rtl" : "ltr"}
                >
                  <Typography variant="h2" gutterBottom>
                       {t("Gaza")}
                  </Typography>
                  <Typography variant="h5" gutterBottom>
                    {timeAndDate}
                  </Typography>
                </div>
                {/* ==CITY & TIME== */}
                <hr />
                {/*CONTAINER OF DEGREE CLOUD ICON */}
                <div
                  style={{ display: "flex", justifyContent: "space-around" }}
                >
                  {/* DEGREE & DESCRIPIN */}
                  <div>
                    {/* TEMP */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignContent: "center",
                      }}
                    >
                      <Typography variant="h1">{temp.number}</Typography>
                      <img src={temp.icon} />
                    </div>
                    {/* ==TEMP==*/}
                    <div>
                      <Typography variant="h6">
                        {t(temp.description)}

                      </Typography>
                      
                      {/*MIN & MAX */}
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          justifyItems: "center",
                        }}
                      >
                        <div>{t("min")}: {temp.min}</div>
                        <div style={{ margin: "0px 5px" }}>|</div>
                        <div>{t("max")}: {temp.max}</div>
                      </div>
                    </div>
                    {/* ==TEMP==*/}
                  </div>
                  {/* ==DEGREE & DESCRIPIN== */}
                  <CloudIcon style={{ fontSize: "200px" }} />
                </div>
                {/*CONTAINER OF DEGREE CLOUD ICON ===*/}
              </div>
              {/*== CONTENT== */}
            </div>
            {/* ===CARD=== */}
            {/*TRENSLATIN CONTAINER */}
            <div
              dir={locale == "ar" ? "rtl" : "ltr"}
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "end",
                marginTop: "20px",
              }}
            >
              <Button style={{ color: "white" }} variant="text" onClick={handleLanguageClick}>
                {locale == "en" ? "Arabic": "انجليزي"}
              </Button>
            </div>
            {/*==TRENSLATIN CONTAINER== */}
          </div>
          {/*==CONTENT CONTAINER== */}
        </Container>
      </ThemeProvider>
    </div>
  );
}

export default App;

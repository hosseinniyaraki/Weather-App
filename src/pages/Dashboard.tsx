import { Box, Container, Grid } from "@mui/material";
import Todayweather from "../components/Dashboard/Todayweather";
import Forecast from "../components/Dashboard/Forecast";
import Footer from "../components/Dashboard/Footer";
import WeatherChart from "../components/Dashboard/Chart";
import Header from "../components/Dashboard/Header";


export default function Dashboard() {
  return (
    <Box component={"main"}>
      <Header />

      <Container
        maxWidth="xl"
        sx={{
          py: { xs: 2, md: 3 },
        }}
      >
        <Box>
          <Box sx={{ flexGrow: 1 }}>
            <Grid container>
              <Grid
                size={{ xs: 12, lg: 5 }}
                sx={{ display: "flex", justifyContent: "center" }}
              >
                <Todayweather />
              </Grid>

              <Grid
                size={{ xs: 12, lg: 7 }}
                sx={{ display: "flex", justifyContent: "center" }}
              >
                <WeatherChart />
              </Grid>
            </Grid>

            <Grid sx={{ m: 0 }}>
              <Forecast />
            </Grid>
          </Box>
        </Box>
      </Container>

      <Footer />
    </Box>
  );
}

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
} from "@mui/material";

import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

function Navbar() {
  return (
    <AppBar
      position="static"
      sx={{
        background: "transparent",
        boxShadow: "none",
        padding: "10px 40px",
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h5" fontWeight="bold">
          Fashion
        </Typography>

        <div className="flex gap-6">
          <Button color="inherit">HOME</Button>
          <Button color="inherit">NEW ARRIVALS</Button>
          <Button color="inherit">SPECIAL SALE</Button>
          <Button color="inherit">CONTACT</Button>
        </div>

        <IconButton color="inherit">
          <ShoppingCartIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
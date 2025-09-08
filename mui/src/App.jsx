import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import DeleteIcon from "@mui/icons-material/Delete";
import SendIcon from "@mui/icons-material/Send";
import { styled } from "@mui/material/styles";

function App() {
  const Styledbutton = styled(Button)({
    "&:hover": { backgroundColor: "greenyellow", color: "grey" },
  });

  return (
    <>
      <Typography
        variant="h2"
        component="h1"
        sx={{
          fontWeight: "light",
        }}
      >
        {" "}
        Material UI
      </Typography>
      <Button variant="text" onClick={() => alert("working")}>
        Text
      </Button>
      <Button variant="contained" disabled>
        Contained
      </Button>
      <Button variant="outlined">Outlined</Button>
      <br />
      {/* button used custome component */}
      <Styledbutton variant="outlined" startIcon={<DeleteIcon />}>
        custome styled Delete
      </Styledbutton>
      <br />
      <Button variant="contained" endIcon={<SendIcon />} disableElevation>
        Send
      </Button>
      {/* styled package custome combonent */}
    </>
  );
}

export default App;

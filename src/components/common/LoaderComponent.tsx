import { Box } from "@mui/material";
import './loader.css';

const LoaderComponent: React.FC = () => {
  return (
    <>
      <div className="blurred-background">
      <div className="circular-loader-container">
      <div className="loader"></div>
    </div>
    </div>
      {/* <h4 className="w-100 text-center my-3">Loading...</h4> */}
    </>
  );
};

export default LoaderComponent;
  
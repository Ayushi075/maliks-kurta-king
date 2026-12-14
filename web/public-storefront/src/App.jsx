import Header from "../../shared-ui/components/Header";
import Footer from "../../shared-ui/components/Footer";
import Button from "../../shared-ui/components/Button";
import Input from "../../shared-ui/components/Input";
import Badge from "../../shared-ui/components/Badge";

function App() {
  return (
    <div>
      <Header />

      <div className="p-10">
        <h2 className="text-3xl font-bold mb-5">
          Welcome to MALIK'S KURTA KING
        </h2>

        <Input placeholder="Enter your name" />

        <div className="mt-5">
          <Button onClick={() => alert("Button clicked!")}>
            Shop Now
          </Button>
        </div>

        <div className="mt-5">
          <Badge>Available</Badge>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default App;
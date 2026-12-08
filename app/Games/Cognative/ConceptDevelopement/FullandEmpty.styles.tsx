import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  GameText: {
    textAlign: "center",
    fontSize: width * 0.025,
  },
  categoryBg: {
    alignSelf: "center",
    paddingHorizontal: width * 0.022,
    paddingVertical: width * 0.007,
    backgroundColor: "#FDC300",
    borderEndEndRadius: 20,
    borderTopEndRadius: 11,
    borderTopLeftRadius: 11,
    borderBottomLeftRadius: 20,
    borderWidth: 6,
    borderColor: "#FD9C00",
    marginTop: 30,
  },
  level: {
    color: "#FFD43B",
    fontSize: 20,
    fontWeight: "bold",
  },
  elements: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    gap: width * 0.060,
  },
  element: {
    width: width * 0.28,
    height: width * 0.225,
    alignItems: "center", 
    justifyContent: "center",
    marginTop: width * 0.02,
    marginBottom: width * 0.05,
  },
  elementimage: {
    width: width * 0.18,
  },
  message: {
    color: "#FFD43B",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 35,
  },
});

export default styles;
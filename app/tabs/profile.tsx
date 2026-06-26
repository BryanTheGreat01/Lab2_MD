import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

const profile = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require("../../assets/images/plus.png")}
          style={styles.headerImg}
        />

        <Text style={styles.headerText}>_Maybe.dami</Text>

        <Image
          source={require("../../assets/images/3column.png")}
          style={styles.headerImg}
        />
      </View>

      <View style={styles.profile}>
        <Image
          source={require("../../assets/images/person.png")}
          style={styles.circle}
        />

        <View style={styles.info}>
          <Text style={styles.name}> Chris</Text>

          <View style={styles.details}>
            <Text style={styles.name}> 0</Text>
            <Text style={styles.name}> 224</Text>
            <Text style={styles.name}> 646</Text>
          </View>

          <View style={styles.details}>
            <Text style={styles.name}> posts</Text>
            <Text style={styles.name}> followers</Text>
            <Text style={styles.name}> following</Text>
          </View>
        </View>
      </View>

      <View style={styles.header}>
        <Text style={styles.bio}>
          {" "}
          Hello There! I am Chris nice to meet you
        </Text>
      </View>

      <View style={styles.profileE}>
        <View style={styles.cylinder}>
          <Text style={styles.edit}> EditProfile </Text>
        </View>
        <View style={styles.cylinder}>
          <Text style={styles.edit}> ShareProfile </Text>
        </View>
      </View>

      <View style={styles.icons}>
        <Image
          source={require("../../assets/images/3column.png")}
          style={styles.Img}
        />

        <Image
          source={require("../../assets/images/persnImg.png")}
          style={styles.Img}
        />

        <Image
          source={require("../../assets/images/video.png")}
          style={styles.Img}
        />
      </View>

      <View style={styles.advert}>
        <Text style={styles.adText}>CREATE YOUR FIRST POST</Text>
      </View>
    </View>
  );
};

export default profile;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    fontWeight: "bold",
    marginTop: 20,
    justifyContent: "space-between",
    marginHorizontal: 30,
  },

  profile: {
    flexDirection: "row",
    alignItems: "center",
    fontWeight: "bold",
    marginTop: 20,
    marginHorizontal: 30,
  },

  container: {
    flex: 1,
    backgroundColor: "#101229",
    width: "45%",
    alignSelf: "center",
  },

  headerText: {
    fontWeight: "bold",
    fontSize: 20,
    color: "white",
  },

  headerImg: {
    marginVertical: 10,
    width: 20,
    height: 20,
  },

  circle: {
    width: 90,
    height: 90,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "grey",
    backgroundColor: "white",
  },

  name: {
    color: "white",
    marginLeft: 20,
    marginRight: 40,
    fontSize: 15,
    marginBottom: 2,
  },

  info: {
    flexDirection: "column",
  },

  details: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  bio: {
    color: "white",
    fontSize: 15,
  },

  profileE: {
    flexDirection: "row",
    marginTop: 20,
    marginHorizontal: 30,
    width: 400,
    height: 30,
    justifyContent: "space-between",
  },

  cylinder: {
    width: 197,
    backgroundColor: "grey",
    marginVertical: 5,
    height: 30,
    borderRadius: 20,
    justifyContent: "center",
  },

  edit: {
    alignSelf: "center",
    marginVertical: 5,
    fontWeight: "bold",
  },

  icons: {
    flexDirection: "row",
    alignItems: "center",
    fontWeight: "bold",
    marginTop: 20,
    justifyContent: "space-between",
    marginHorizontal: 60,
  },

  Img: {
    width: 20,
    height: 20,
  },
  advert: {
    marginTop: 20,
    alignItems: "center",
  },

  adText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
  },
});

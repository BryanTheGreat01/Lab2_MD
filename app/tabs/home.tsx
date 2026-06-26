import React from "react";
import {
  FlatList,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

const stories = [
  {
    id: "1",
    name: "Your story",
    image: require("../../assets/images/blank.png"),
  },

  {
    id: "2",
    name: "jidion_35",
    image: require("../../assets/images/jidion.png"),
  },
  {
    id: "3",
    name: "MJ_Official",
    image: require("../../assets/images/mj.png"),
  },
  {
    id: "4",
    name: "Josh_0",
    image: require("../../assets/images/josh.png"),
  },
];

const posts = [
  {
    id: "1",
    username: "nottaken.exe",
    profile: require("../../assets/images/profile.png"),
    postImage: require("../../assets/images/post.png"),
  },
];

const Home = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require("../../assets/images/column.png")}
          style={styles.Img}
        />

        <Text style={styles.headerText}> Instagram </Text>

        <Image
          source={require("../../assets/images/heart.png")}
          style={styles.Img}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.storyContainer}
      >
        {stories.map((story) => (
          <View key={story.id} style={styles.story}>
            <Image source={story.image} style={styles.storyImage} />

            <Text style={styles.storyText} numberOfLines={2}>
              {story.name}
            </Text>
          </View>
        ))}
      </ScrollView>

      <FlatList
        data={posts}
        keyExtractor={(post) => post.id}
        contentContainerStyle={{ paddingBottom: 50 }}
        renderItem={({ item }) => (
          <View style={styles.postContainer}>
            <View style={styles.userInfo}>
              <Image source={item.profile} style={styles.profileImage} />
              <Text style={styles.userName}>{item.username}</Text>
            </View>
            <Image source={item.postImage} style={styles.postImage} />
          </View>
        )}
      />
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101225",
    paddingTop: StatusBar.currentHeight || 0,
    paddingHorizontal: 20,
    paddingLeft: 70,
    paddingRight: 70,
    marginRight: 90,
    marginLeft: 90,
  },

  Img: {
    width: 40,
    height: 40,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#5a5a5a",
    marginTop: 10,
    padding: 10,
  },

  headerText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ffffff",
  },

  storyContainer: {
    flexDirection: "row",
    paddingVertical: 5,
    paddingHorizontal: 15,
  },

  story: {
    marginTop: 10,
    marginRight: 15,
    width: 90,
    alignItems: "center",
    justifyContent: "center",
  },
  storyImage: {
    width: 50,
    height: 50,
    borderRadius: 35,
    borderWidth: 3,
    borderColor: "#d624a1",
    resizeMode: "cover",
  },
  storyText: {
    fontSize: 12,
    marginTop: 5,
    textAlign: "center",
    color: "#ffffff",
    width: 85,
    overflow: "hidden",
  },

  postContainer: {
    marginTop: 20,
    marginBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    paddingBottom: 10,
  },

  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 5,
  },

  profileImage: {
    width: 40,
    height: 60,

    borderRadius: 20,
    marginRight: 5,
    resizeMode: "contain",
    alignSelf: "center",
  },
  userName: {
    fontSize: 16,
    fontWeight: "bold",
    marginRight: 20,
    color: "#ffffff",
  },

  postImage: {
    width: 400,
    height: 400,
    borderRadius: 10,
    resizeMode: "cover",
    marginBottom: 20,
  },

  postDetails: {
    padding: 10,
  },

  likes: {
    fontWeight: "bold",
  },
  caption: {
    marginTop: 5,
  },

  bold: {
    fontWeight: "bold",
    marginRight: 10,
  },
});

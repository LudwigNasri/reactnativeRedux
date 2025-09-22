import React, { useEffect } from "react";
import { View, Text, FlatList, ActivityIndicator } from "react-native";
import { globalStyles } from "../style/globalcss";
import { fetchposts } from "../redux/posts";
import { useDispatch, useSelector } from "react-redux";
import { RootState , AppDispatch } from "../redux/store";

export default function Posts() {

  const { data , error, loading } = useSelector((state : RootState) => state.post)
  const dispatch = useDispatch<AppDispatch>();


  useEffect(() => {
     dispatch(fetchposts())
  }, [dispatch]);

  if (loading){} <ActivityIndicator size="large" style={{ flex : 1 }} />
  if (error) return <Text>{error}</Text>;


  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>📝 Posts</Text>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={globalStyles.card}>
            <Text style={globalStyles.subtitle}>{item.title}</Text>
            <Text>{item.body}</Text>
          </View>
        )}
      />
    </View>
  );
}

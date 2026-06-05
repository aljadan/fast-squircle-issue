import { FlashList } from "@shopify/flash-list";
import { useState } from "react";
import { Alert, Button, Pressable, Text, View } from "react-native";
import Squircle from "react-native-fast-squircle";

const DATA = Array.from({ length: 30 }, (_, i) => ({ id: String(i), rows: (i % 3) + 1 }));

const SUBSETS = [
  DATA,
  DATA.filter((_, i) => i % 2 === 0),
  DATA.slice(5, 12),
  [...DATA].reverse(),
];

export default function App() {
  const [step, setStep] = useState(0);
  const [useView, setUseView] = useState(false);

  const Box: any = useView ? View : Squircle;

  const runStress = () => {
    let i = 0;
    const id = setInterval(() => {
      setStep((s) => s + 1);
      if (++i > 10) {
        Alert.alert("Stress test completed");
        clearInterval(id)
      }
    }, 500);
  };

  return (
    <View style={{ flex: 1, paddingTop: 64, gap: 8 }}>
      <Pressable
        onPress={() => setUseView((v) => !v)}
        style={{
          marginHorizontal: 12,
          padding: 14,
          borderRadius: 12,
          alignItems: "center",
          backgroundColor: useView ? "#16a34a" : "#dc2626",
        }}
      >
        <Text style={{ color: "#fff", fontSize: 16, fontWeight: "700" }}>
          {useView ? "View" : "SquircleView"}
        </Text>
        <Text style={{ color: "#fff", marginTop: 2 }}>
          {useView ? "won't crash — tap to use SquircleView" : "will crash — tap to use View"}
        </Text>
      </Pressable>

      <Button title="Run stress test" onPress={runStress} />
      <FlashList
        data={SUBSETS[step % SUBSETS.length]}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Box
            style={{
              margin: 8,
              padding: 12,
              borderRadius: 16,
              backgroundColor: "#fff",
              // Clip depends on the item id parity. As the list reorders, a
              // recycled cell gets items of different parity -> its `overflow`
              // flips while it stays mounted -> triggers the crash.
              overflow: Number(item.id) % 2 ? "hidden" : "visible",
            }}
          >
            {Array.from({ length: item.rows }, (_, k) => (
              <Box
                key={k}
                style={{ height: 36, marginTop: 6, borderRadius: 10, backgroundColor: "#eee" }}
              >
                <Text>row {k}</Text>
              </Box>
            ))}
          </Box>
        )}
      />
    </View>
  );
}

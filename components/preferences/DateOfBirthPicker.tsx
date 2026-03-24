import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { useState } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";

import {
  calculateAgeFromDate,
  getMaxDateOfBirth,
  getMinDateOfBirth,
} from "@/lib/dateUtils";
import { hapticSelection } from "@/lib/haptics";
import { useAppTheme } from "@/lib/theme";

interface DateOfBirthPickerProps {
  value: Date;
  onChange: (date: Date) => void;
  showAgeCard?: boolean;
}

const formatDate = (date: Date) => {
  return date.toLocaleDateString("en-GB");
};

export function DateOfBirthPicker({
  value,
  onChange,
  showAgeCard = true,
}: DateOfBirthPickerProps) {
  const { colors } = useAppTheme();
  const age = calculateAgeFromDate(value);
  const [showAndroidPicker, setShowAndroidPicker] = useState(false);

  const handleChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    if (Platform.OS === "android") {
      setShowAndroidPicker(false);

      if (event.type !== "set" || !selectedDate) {
        return;
      }
    }

    if (selectedDate) {
      hapticSelection();
      onChange(selectedDate);
    }
  };

  return (
    <View style={styles.container}>
      {showAgeCard && (
        <View
          style={[styles.ageCard, { backgroundColor: colors.primaryContainer }]}
        >
          <Text style={[styles.ageNumber, { color: colors.primary }]}>
            {age}
          </Text>
          <Text style={[styles.ageLabel, { color: colors.onPrimaryContainer }]}>
            years old
          </Text>
        </View>
      )}

      {Platform.OS === "ios" ? (
        <View style={styles.datePickerWrapper}>
          <DateTimePicker
            value={value}
            mode="date"
            display="spinner"
            onChange={handleChange}
            maximumDate={getMaxDateOfBirth()}
            minimumDate={getMinDateOfBirth()}
            themeVariant="light"
            style={styles.datePicker}
          />
        </View>
      ) : (
        <View style={styles.datePickerWrapper}>
          <Pressable
            style={[
              styles.dateField,
              { borderColor: colors.outline, backgroundColor: colors.surface },
            ]}
            onPress={() => setShowAndroidPicker(true)}
          >
            <Text style={[styles.dateFieldText, { color: colors.onSurface }]}>
              {formatDate(value)}
            </Text>
          </Pressable>

          {showAndroidPicker && (
            <DateTimePicker
              value={value}
              mode="date"
              display="default"
              onChange={handleChange}
              maximumDate={getMaxDateOfBirth()}
              minimumDate={getMinDateOfBirth()}
            />
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: 24,
  },
  ageCard: {
    paddingHorizontal: 48,
    paddingVertical: 24,
    borderRadius: 24,
    alignItems: "center",
  },
  ageNumber: {
    fontSize: 64,
    fontWeight: "800",
    letterSpacing: -2,
  },
  ageLabel: {
    fontSize: 18,
    fontWeight: "500",
    marginTop: -4,
  },
  datePickerWrapper: {
    alignItems: "center",
    width: "100%",
  },
  datePicker: {
    height: 180,
    width: "100%",
  },
  dateField: {
    width: "100%",
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  dateFieldText: {
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
  },
});

import { Ionicons } from "@expo/vector-icons";
import {
  ActivityIndicator,
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View
} from "react-native";
import { transferModalStyles } from "../styles";
import InputField from "./InputField";

import { useState } from "react";

interface TransferModalProps {
  visible: boolean;
  onClose: () => void;
  fundCampaign: any;
  onTransfer: (amount: string, receiver: string, note: string) => Promise<void>;
  isLoading?: boolean;
}

export const TransferModal = ({ 
  visible, 
  onClose, 
  fundCampaign, 
  onTransfer, 
  isLoading = false 
}: TransferModalProps) => {
    const [fundReceiver, setFundReceiver] = useState('');
    const [transferAmount, setTransferAmount] = useState('');
    const [note, setNote] = useState('');

    const handleTransfer = async () => {
        if (!transferAmount || parseFloat(transferAmount) <= 0) {
          Alert.alert('Error', 'Please enter a valid amount');
          return;
        }
    
        if (parseFloat(transferAmount) > (fundCampaign?.balance || 0)) {
          Alert.alert('Error', 'Amount is greater than balance');
          return;
        }

        if (!fundReceiver.trim()) {
          Alert.alert('Error', 'Please enter receiver email');
          return;
        }

        try {
          await onTransfer(transferAmount, fundReceiver, note);
          setFundReceiver('');
          setTransferAmount('');
          setNote('');
          onClose();
        } catch (error) {
          Alert.alert('Error', 'Transfer failed. Please try again.');
        }
      };

    return (
      <Modal
        visible={visible}
        animationType="slide"
        transparent={true}
        onRequestClose={onClose}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={transferModalStyles.modalOverlay}>
            <KeyboardAvoidingView 
              behavior={Platform.OS === "ios" ? "padding" : "height"}
              style={transferModalStyles.keyboardAvoidingView}
            >
              <View style={transferModalStyles.modalContent}>
                <View style={transferModalStyles.modalHeader}>
                  <Text style={transferModalStyles.modalTitle}>Contribute to the campaign</Text>
                  <TouchableOpacity 
                    onPress={onClose}
                    style={transferModalStyles.closeButton}
                  >
                    <Ionicons name="close" size={24} color="#666" />
                  </TouchableOpacity>
                </View>

                <ScrollView 
                  contentContainerStyle={transferModalStyles.scrollContent}
                  showsVerticalScrollIndicator={false}
                  keyboardShouldPersistTaps="handled"
                >
                  <View style={transferModalStyles.inputGroup}>
                    <InputField
                      label="Amount (USD)"
                      placeholder="Enter the amount you want to contribute"
                      value={transferAmount}
                      onChangeText={setTransferAmount}
                      keyboardType="numeric"
                      autoFocus
                    />
                  </View>
                  <View style={transferModalStyles.inputGroup}>
                    <InputField
                      label="Paypal Email of receiver"
                      placeholder="Enter the email Paypal of receiver"
                      value={fundReceiver}
                      onChangeText={setFundReceiver}
                      keyboardType="email-address"
                    />
                  </View>

                  <View style={transferModalStyles.inputGroup}>
                    <InputField
                      label="Note (Optional)"
                      placeholder="Enter a note for the transaction"
                      value={note}
                      onChangeText={setNote}
                      multiline
                      numberOfLines={3}
                    />
                  </View>
                </ScrollView>

                <View style={transferModalStyles.modalActions}>
                  <TouchableOpacity 
                    style={transferModalStyles.cancelButton}
                    onPress={onClose}
                  >
                    <Text style={transferModalStyles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={[transferModalStyles.confirmButton, isLoading && transferModalStyles.disabledButton]}
                    onPress={handleTransfer}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <ActivityIndicator size="small" color="white" />
                    ) : (
                      <Text style={transferModalStyles.confirmButtonText}>Confirm</Text>
                    )}
                  </TouchableOpacity>
                </View>
              </View>
            </KeyboardAvoidingView>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    )
}


export interface documentBarStyle {
    language: string;
    selected: boolean
}
export interface documentBar {
    title: string;
    onPress: () => void;
    selected: boolean
}
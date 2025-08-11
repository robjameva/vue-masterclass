// REV THIS IS DEPRECATED
// SEE Provide/Inject for another way to share state
// But I like composables better


// REV notice how this const is outside the composable function
// that makes it a global state variable that can be used
// across all components
const menuOpen = ref(false);

export const useMenu = () => {
  // REV if I left the const inside the composable function
  // it would be a local state variable that can only be used
  // by a component that imports and uses this composable function
  // const menuOpen = ref(false);
  const toggleMenu = () => menuOpen.value = !menuOpen.value;

  return {
    menuOpen,
    toggleMenu,
  };
}

import Navigation from "src/Admin/organisms/Navigation";

function StoryBook() {
  const subNavigationItems: any = ["All Events", "Create", "Hosts"];

  return (
    <div>
      <Navigation
        activeNavigationPaneItem={"Events"}
        subNavigationPaneItems={subNavigationItems}
        subNavigationPaneActiveItem="Hosts"
        breadCrumbs={[]}
      >
        <div>Hello World</div>
      </Navigation>
    </div>
  );
}

export default StoryBook;

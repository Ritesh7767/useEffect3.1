const ThemeBox = ({theme}: {theme: boolean}) => {
  return (
    <div className={`container ${theme && 'dark'}`}>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur, repudiandae. Hic voluptates minus animi porro magnam fuga ipsum perspiciatis vero blanditiis iure, similique quam ex nemo architecto mollitia et earum distinctio, illum reprehenderit consequuntur vitae ratione! Rem quo, impedit rerum quisquam quia nemo. Dolorum, fugit suscipit at dolor molestiae ea eaque hic esse a, consequatur vel assumenda natus voluptas ad ipsa dolore consequuntur ipsam incidunt! Consequuntur accusamus esse nisi cumque laudantium, voluptas alias tempore repellat labore architecto aliquam possimus fugit harum distinctio numquam dolores dolorem fugiat similique cupiditate perferendis adipisci tenetur eius minima. Sapiente placeat iure amet architecto, possimus nam!</p>
    </div>
  )
}

export default ThemeBox
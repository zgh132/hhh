document.addEventListener('DOMContentLoaded', function() {
    const imageBox = document.getElementById('imageBox');
    const changeImageBtn = document.getElementById('changeImageBtn');
    const image = document.querySelector('.image');
    const imageTitle = document.querySelector('.image-info h3');
    const imageDesc = document.querySelector('.image-info p');
    
    // 图片数据
    const images = [
        {
            url: 'https://via.placeholder.com/600x400/3498db/ffffff',
            title: '蓝色图片',
            desc: '这是一张蓝色背景的示例图片'
        },
        {
            url: 'https://via.placeholder.com/600x400/e74c3c/ffffff',
            title: '红色图片',
            desc: '这是一张红色背景的示例图片'
        },
        {
            url: 'https://via.placeholder.com/600x400/2ecc71/ffffff',
            title: '绿色图片',
            desc: '这是一张绿色背景的示例图片'
        }
    ];
    
    let currentImageIndex = 0;
    
    // 更换图片函数
    function changeImage() {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        const newImage = images[currentImageIndex];
        
        // 添加淡出效果
        imageBox.style.opacity = 0;
        
        setTimeout(() => {
            image.src = newImage.url;
            image.alt = newImage.title;
            imageTitle.textContent = newImage.title;
            imageDesc.textContent = newImage.desc;
            
            // 添加淡入效果
            imageBox.style.opacity = 1;
        }, 300);
    }
    
    // 按钮点击事件
    changeImageBtn.addEventListener('click', changeImage);
    
    // 图片点击事件
    imageBox.addEventListener('click', function() {
        alert('您点击了图片！');
    });
});
import base64

def unicode_to_base64(text):
    """
    将Unicode文本转换为Base64编码
    
    参数:
        text (str): 要转换的Unicode文本
        
    返回:
        str: Base64编码的字符串
    """
    # 将Unicode文本编码为UTF-8字节
    text_bytes = text.encode('utf-8')
    
    # 将字节转换为Base64编码
    base64_bytes = base64.b64encode(text_bytes)
    
    # 将Base64字节转换回字符串
    base64_string = base64_bytes.decode('ascii')
    
    return base64_string

if __name__ == "__main__":
    # 简单的命令行界面
    try:
        user_input = input("请输入要转换为Base64的Unicode文本: ")
        result = unicode_to_base64(user_input)
        print(f"Base64编码结果: {result}")
    except Exception as e:
        print(f"发生错误: {e}")

# 使用示例:
# 示例1: 简单ASCII字符
# 输入: "Hello World"
# 输出: "SGVsbG8gV29ybGQ="

# 示例2: 中文字符
# 输入: "你好，世界"
# 输出: "5L2g5aW977yM5LiW55WM"
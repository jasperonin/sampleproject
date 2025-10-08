from random import shuffle
"""
Your password should include
3 uppercase
3 lowercase
3 numbers (int)
3 special charactes [$,!,#,@,?',']
"""
def password():
    lower_case = [chr(x) for x in range(97,123)]
    uppper_case  = [chr(x) for x in range(65,91)]
    number = [str(x) for x in range(10)]
    special_char = ["$","!","#","@","?",',']

    shuffle(lower_case)
    shuffle(uppper_case)
    shuffle(number)
    shuffle(special_char)

    sliced = f'{"".join(lower_case[:3])}{"".join(uppper_case[:3])}{"".join(number[:3])}{"".join(special_char[:3])}'
    new_list = list(sliced)
    return new_list


def isValidPassword(pword):
    return all(([len(pword)>8, any(c.upper() for c in pword), any(c.lower() for c in pword), any(c in '!$,@#%' for c in pword)]))

pword = "JAsper007!"
print(isValidPassword(pword))